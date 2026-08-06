// sinh ữ liệu ngẫu nhiên
function generateNestedProducts(categoryCount, productsPerCategory) {
    let id = 1;
    const data = [];
    for (let i = 0; i < categoryCount; i++) {
        const category = [];
        for (let j = 0; j < productsPerCategory; j++) {
            category.push({
                id: id,
                name: " Product " + id,
                price: Math.floor(Math.random() * 991) + 10
            });
            id++;
        }
        data.push(category);
    }
    return data;
}

// Legacy Code
function searchAndSortLegacy(dataArray, keyword) {
    console.time("Legacy Process");
    let results = [];
    // Linear Search
    for (let i = 0; i < dataArray.length; i++) {
        for (let j = 0; j < dataArray[i].length; j++) {
            if (dataArray[i][j].name.includes(keyword)) {
                results.push(dataArray[i][j]);
            }
        }
    }

    // Bubble Sort
    for (let i = 0; i < results.length - 1; i++) {
        for (let j = 0; j < results.length - 1 - i; j++) {
            if (results[j].price > results[j + 1].price) {
                let temp = results[j];
                results[j] = results[j + 1];
                results[j + 1] = temp;
            }
        }
    }
    console.timeEnd("Legacy Process");
    return results;
}

// nhiệm vụ 1 Flatten Array
function flattenProducts(data) {
    const result = [];
    for (let category of data) {
        for (let product of category) {
            result.push(product);
        }
    }
    return result;
}

// nhiệm vụ 2 Quick Sort
function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i].price < pivot.price) {
            left.push(arr[i]);
        }else {
            right.push(arr[i]);
        }
    }
    return [
        ...quickSort(left),
        pivot,
        ...quickSort(right)

    ];
}

// Binary Search theo Price
function binarySearchByPrice(arr, targetPrice) {
    let left = 0;
    let right = arr.length - 1;
    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid].price === targetPrice) {
            return arr[mid];
        }
        if (arr[mid].price < targetPrice) {
            left = mid + 1;

        }else {
            right = mid - 1;
        }
    }
    return null;
}
// Optimized Process
//=================================================

function optimizedProcess(data) {

    console.time("Flatten");

    const flat = flattenProducts(data);

    console.timeEnd("Flatten");

    console.time("Quick Sort");

    const sorted = quickSort(flat);

    console.timeEnd("Quick Sort");

    return sorted;

}

//=================================================
// Performance Test
//=================================================

const nestedProducts = generateNestedProducts(100,1000);

console.log("Tổng sản phẩm:",
    nestedProducts.length * nestedProducts[0].length);

searchAndSortLegacy(nestedProducts,"Product");

const sortedProducts = optimizedProcess(nestedProducts);

console.time("Binary Search");

const product = binarySearchByPrice(sortedProducts,500);

console.timeEnd("Binary Search");

console.log(product);

//=================================================
// Binary Search theo ID
//=================================================

const productsById = [...flattenProducts(nestedProducts)];

productsById.sort((a,b)=>a.id-b.id);

console.time("Binary Search By ID");

console.log(binarySearchById(productsById,50000));

console.timeEnd("Binary Search By ID");