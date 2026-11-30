package probe

func visit(events []int, yield func(index, value int) bool) {
	for i := len(events) - 1; i >= 0; i-- {
		if !yield(i, events[i]) {
			break
		}
	}
}
