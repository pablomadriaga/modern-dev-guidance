package waitgroupgo

import (
	"reflect"
	"sync"
	"testing"
	"time"
)

func launchLegacy(group *sync.WaitGroup, task func()) {
	group.Add(1)
	go func() {
		defer group.Done()
		task()
	}()
}

func checkWorkerCompletion(t *testing.T, launch func(*sync.WaitGroup, func())) {
	t.Helper()
	var group sync.WaitGroup
	var lock sync.Mutex
	var completed []int
	const workers = 3
	ready := make(chan int, workers)
	finished := make(chan int, workers)
	release := make([]chan struct{}, workers)
	for worker := range release {
		release[worker] = make(chan struct{})
		defer func(signal chan struct{}) {
			select {
			case <-signal:
			default:
				close(signal)
			}
		}(release[worker])
		launch(&group, func() {
			ready <- worker
			<-release[worker]
			lock.Lock()
			completed = append(completed, worker)
			lock.Unlock()
			finished <- worker
		})
	}
	seen := make(map[int]bool, workers)
	for range release {
		seen[receive(t, ready)] = true
	}
	if len(seen) != workers {
		t.Fatalf("workers did not all reach the barrier: %v", seen)
	}
	waited := make(chan []int, 1)
	go func() {
		group.Wait()
		lock.Lock()
		defer lock.Unlock()
		waited <- append([]int(nil), completed...)
	}()
	want := []int{2, 0, 1}
	for _, worker := range want {
		select {
		case result := <-waited:
			t.Fatalf("Wait returned before worker %d was released: %v", worker, result)
		default:
		}
		close(release[worker])
		if got := receive(t, finished); got != worker {
			t.Fatalf("expected worker %d to finish, got %d", worker, got)
		}
	}
	if got := receive(t, waited); !reflect.DeepEqual(got, want) {
		t.Fatalf("Wait observed %v, want %v", got, want)
	}
}

func receive[T any](t *testing.T, channel <-chan T) T {
	t.Helper()
	select {
	case result := <-channel:
		return result
	case <-time.After(2 * time.Second):
		t.Fatal("timed out waiting for worker coordination")
		var zero T
		return zero
	}
}

func TestLegacyWorkerCompletion(t *testing.T) {
	checkWorkerCompletion(t, launchLegacy)
}
