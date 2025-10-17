/**
 * Write a function named containsDuplicate that takes an array of integers (nums) as input 
 * and returns true if any value appears at least twice in the array, and false if every element is distinct.
 *
 * Problem: Given an integer array nums, return true if any value appears at least twice in the array, 
 * and return false if every element is distinct.
 *
 * Examples:
 * - containsDuplicate([1,2,3,1]) → true
 * - containsDuplicate([1,2,3,4]) → false  
 * - containsDuplicate([1,1,1,3,3,4,3,2,4,2]) → true
 */

const containsDuplicate = (nums) => {
  //write your code here
  let s = {}
for (let i =0; i < nums.length; i++){
  if (s[nums[i]]){
    s[nums[i]]++
  } else {
     s[nums[i]] = 1
  }
} 
for (let i =0; i < nums.length; i ++){
  if (s[nums[i]]++){
    return true
 } else if (s[nums[i]] = 1){  
      return false 
  }
  // I tried else if with so many diffrerte things such as empty strings, just string, num. But it still didn't work.
  // I don't know why it's not working for false statment. 
  
  // I used -1 to get the last element in an array:
return -1 
}
};

// Export the function for testing
module.exports = { containsDuplicate };

// Example usage (commented out to avoid interference with tests)
// console.log(containsDuplicate([1,2,3,1])); // → true
// console.log(containsDuplicate([1,2,3,4])); // → false
// console.log(containsDuplicate([1,1,1,3,3,4,3,2,4,2])); // → true