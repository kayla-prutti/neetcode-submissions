class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        // Remove all spaces and special characters from the string
        // Convert all letters to lowercase
        // Split the cleaned string into an array of characters
        // Reverse the array and join it back into a string
        // Compare the cleaned string with the reversed string
        // If both strings are equal, return true
        // Otherwise, return false

        // Space Complexity: O(n) (Linear)
        const newString = s.replace(/[^a-z0-9]/gi, "").toLowerCase();
        const reversedString = newString.split("").reverse().join("")
        return newString === reversedString;
    }
}
