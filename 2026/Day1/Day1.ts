import * as fs from 'fs'

const itemCount = {}

fs.readFileSync('./Day1/input.txt', 'utf-8').split('\n').forEach((line) => {
    itemCount[line] = (itemCount[line] || 0) + 1
})

// const sortedItems = Object.entries(itemCount).sort((a, b) => b[1] - a[1]) problem 1 solve
const sortedItems = Object.entries(itemCount).sort((a, b) => b[1] - a[1]).reverse()


const itemsToMultiply = [parseInt(sortedItems[0][0]), parseInt(sortedItems[1][0]), parseInt(sortedItems[2][0])]
console.log(itemsToMultiply.reduce((acc, curr) => acc * curr, 1))