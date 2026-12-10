package counter

import (
	"sync"
	"testing"
)

func TestCounter(t *testing.T) {
	for name, counter := range map[string]interface {
		add()
		load() uint64
	}{"legacy": &legacyCounter{}, "typed": &typedCounter{}} {
		t.Run(name, func(t *testing.T) {
			if initial := counter.load(); initial != 0 {
				t.Fatalf("initial count = %d, want 0", initial)
			}

			const workers = 8
			const updates = 1000
			var done sync.WaitGroup
			done.Add(workers)
			for i := 0; i < workers; i++ {
				go func() {
					defer done.Done()
					for n := 0; n < updates; n++ {
						counter.add()
					}
				}()
			}
			done.Wait()
			if final := counter.load(); final != workers*updates {
				t.Fatalf("final count = %d, want %d", final, workers*updates)
			}
		})
	}
}
