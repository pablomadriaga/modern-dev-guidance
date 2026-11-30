package counter

import "sync/atomic"

type legacyCounter struct {
	count uint64
}

func (c *legacyCounter) add() {
	atomic.AddUint64(&c.count, 1)
}

func (c *legacyCounter) load() uint64 {
	return atomic.LoadUint64(&c.count)
}

type typedCounter struct {
	count atomic.Uint64
}

func (c *typedCounter) add() {
	c.count.Add(1)
}

func (c *typedCounter) load() uint64 {
	return c.count.Load()
}
