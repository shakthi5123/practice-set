// Linear Search vs Binary Search
// in linear we start from index 0 we scan the array from start to end and we compare the element with the target if we find the target we return the index otherwise we return -1

// Ex :

const arr = [4, 2, 7, 1, 9]
const target = 7

function linearSearch(arr, target) {
   for (let i = 0; i < arr.length; i++) {
      if (arr[i] === target) {
         return i // return the index of the target
      }
   }
   return -1 // return -1 if the target is not found
}

console.log(linearSearch(arr, target)) // Output: 2

// In binary search we need to have a sorted array and we start from the middle of the array and we compare the middle element with the target if we find the target we return the index otherwise if the middle element is greater than the target we search in the left half of the array and if the middle element is less than the target we search in the right half of the array and we repeat this process until we find the target or we reach the end of the array

// Ex :

const Barr = [1, 3, 5, 7, 9, 11]
const Btarget = 7

// for two pointer we use left and right pointers to traverse the array from both ends and we compare the elements at the left and right pointers with the target if we find the target we return the index otherwise if the sum of the elements at the left and right pointers is greater than the target we move the right pointer to the left and if the sum is less than the target we move the left pointer to the right and we repeat this process until we find the target or we reach the end of the array

function binarySearch(Barr, Btarget) {
   let left = 0
   let right = Barr.length - 1

   while (left <= right) {
      let mid = Math.floor((left + right) / 2)

      if (Barr[mid] === Btarget) {
         return mid // return the index of the target
      }else if (Barr[mid] < Btarget) {
         let left = mid + 1 // move the left pointer to the right
      }else {
         let right = mid - 1 // move the right pointer to the left
      }
   }
   return - 1; // return -1 if the target is not found

}

console.log(binarySearch(Barr, Btarget)) // Output: 3



// concept thinking 
// [2, 4, 6, 8, 10, 12, 14]
// So we have a sorted array so now we have to find the mid it is done by dividing the search by left + right /2 we find the mid so the first is 8 so now compare with target 8 < 12 so ignore the left now we have 10 12 14 mid is 12 so mid 12 the target we got the ans 