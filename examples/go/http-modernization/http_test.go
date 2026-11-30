package modernization

import (
	"context"
	"fmt"
	"go/version"
	"io"
	"net/http"
	"net/http/httptest"
	"net/http/httptrace"
	"runtime"
	"strings"
	"testing"
	"time"
)

func TestOriginPolicy(t *testing.T) {
	writes := 0
	handler := http.NewCrossOriginProtection().Handler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method == http.MethodPost {
			writes++
		}
		w.WriteHeader(http.StatusNoContent)
	}))
	for _, tc := range []struct {
		name, method, site string
		status, writes     int
	}{
		{"browser same origin", "POST", "same-origin", 204, 1},
		{"browser cross origin", "POST", "cross-site", 403, 0},
		{"read only", "GET", "cross-site", 204, 0},
		{"non browser without origin metadata", "POST", "", 204, 1},
	} {
		t.Run(tc.name, func(t *testing.T) {
			before := writes
			req := httptest.NewRequest(tc.method, "https://app.example/settings", nil)
			if tc.site != "" {
				req.Header.Set("Sec-Fetch-Site", tc.site)
			}
			recorder := httptest.NewRecorder()
			handler.ServeHTTP(recorder, req)
			if recorder.Code != tc.status || writes-before != tc.writes {
				t.Fatalf("status/writes = %d/%d, want %d/%d", recorder.Code, writes-before, tc.status, tc.writes)
			}
		})
	}
}

func TestShortHTTP1BodyReuse(t *testing.T) {
	for _, manual := range []bool{true, false} {
		t.Run(fmt.Sprintf("manual-drain=%t", manual), func(t *testing.T) {
			payload := strings.Repeat("a", 2048)
			server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				fmt.Fprint(w, payload)
			}))
			defer server.Close()
			transport := &http.Transport{}
			defer transport.CloseIdleConnections()
			client := &http.Client{Transport: transport, Timeout: 3 * time.Second}
			idle := make(chan error, 1)
			trace := &httptrace.ClientTrace{PutIdleConn: func(err error) { idle <- err }}
			req, err := http.NewRequestWithContext(httptrace.WithClientTrace(context.Background(), trace), http.MethodGet, server.URL, nil)
			if err != nil {
				t.Fatal(err)
			}
			first, err := client.Do(req)
			if err != nil {
				t.Fatal(err)
			}
			prefix := make([]byte, 1)
			_, readErr := io.ReadFull(first.Body, prefix)
			var drainErr error
			if manual {
				_, drainErr = io.Copy(io.Discard, first.Body)
			}
			closeErr := first.Body.Close()
			if first.ProtoMajor != 1 || string(prefix) != "a" || readErr != nil || drainErr != nil || closeErr != nil {
				t.Fatalf("first HTTP/1 read failed: protocol=%s prefix=%q errors=%v/%v/%v", first.Proto, prefix, readErr, drainErr, closeErr)
			}
			wantReuse := manual || version.Compare(runtime.Version(), "go1.27.0") >= 0
			if wantReuse {
				select {
				case err := <-idle:
					if err != nil {
						t.Fatal(err)
					}
				case <-time.After(time.Second):
					t.Fatal("connection did not return to the idle pool")
				}
			}
			reused := false
			nextTrace := &httptrace.ClientTrace{GotConn: func(info httptrace.GotConnInfo) { reused = info.Reused }}
			req = req.Clone(httptrace.WithClientTrace(context.Background(), nextTrace))
			second, err := client.Do(req)
			if err != nil {
				t.Fatal(err)
			}
			bytes, readErr := io.ReadAll(second.Body)
			closeErr = second.Body.Close()
			if readErr != nil || closeErr != nil || string(bytes) != payload || reused != wantReuse {
				t.Fatalf("second response: reused=%t want=%t, bytes=%d, errors=%v/%v", reused, wantReuse, len(bytes), readErr, closeErr)
			}
			t.Logf("%s manual-drain=%t reused=%t body=%d", runtime.Version(), manual, reused, len(bytes))
		})
	}
}
