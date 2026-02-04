const arr1 = [true,true,false,false,true]

const arr2  = arr1.map((num) => {

  if (num === true){
    return Math.random()
  }

  return 0;
})
console.log(arr1)
console.log(arr2)