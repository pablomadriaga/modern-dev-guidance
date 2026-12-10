//go:build go1.25

package waitgroupgo

import (
	"sync"
	"testing"
)

func TestWaitGroupGoWorkerCompletion(t *testing.T) {
	checkWorkerCompletion(t, (*sync.WaitGroup).Go)
}
