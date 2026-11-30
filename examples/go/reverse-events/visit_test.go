package probe

import (
	"reflect"
	"slices"
	"testing"
)

type event struct {
	index int
	value int
}

func TestVisit(t *testing.T) {
	tests := []struct {
		name   string
		input  []int
		stopAt int
		want   []event
	}{
		{name: "nil"},
		{name: "empty", input: []int{}},
		{name: "reverse order with original indexes", input: []int{2, 2, 7}, want: []event{{2, 7}, {1, 2}, {0, 2}}},
		{name: "early stop", input: []int{2, 2, 7}, stopAt: 1, want: []event{{2, 7}}},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			before := slices.Clone(test.input)
			var got []event
			visit(test.input, func(index, value int) bool {
				got = append(got, event{index, value})
				return len(got) != test.stopAt
			})
			if !reflect.DeepEqual(got, test.want) {
				t.Fatalf("visited %v, want %v", got, test.want)
			}
			if !reflect.DeepEqual(test.input, before) {
				t.Fatalf("modified input to %v, want %v", test.input, before)
			}
		})
	}
}
