function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Found target, return its index
    } else if (arr[mid] < target) {
      left = mid + 1; // Remove the left half
    } else {
      right = mid - 1; // Remove the right half
    }
  }

  return -1; // Target not found
}

const example = [1, 2, 3, 6, 7, 8, 12, 14, 15, 17, 20, 23, 24, 30]
const target = binarySearch(example, 12)

console.log(`The target is on index ${target}`)