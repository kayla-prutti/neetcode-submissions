/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    // Time: O(n) | Space: O(1)
    reverseList(head: ListNode | null): ListNode {
        let prev = null;
        let current = head;

        while (current !== null) {
            const next = current.next; // 1. Save the rest of the list
            current.next = prev;       // 2. Reverse the pointer backward
            prev = current;            // 3. Slide prev forward
            current = next;            // 4. Slide current forward
        }
        return prev; // prev becomes the new head
    }
}
