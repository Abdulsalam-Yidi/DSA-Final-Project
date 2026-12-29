
function bubbleSort(students) {
    const arr = [...students];

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
            if ((arr[j].average || 0) < (arr[j + 1].average || 0)) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }

    return arr;
}

function selectionSort(students) {
    const arr = [...students];

    for (let i = 0; i < arr.length; i++) {
        let highest = i;

        for (let j = i + 1; j < arr.length; j++) {
            if ((arr[j].average || 0) > (arr[highest].average || 0)) {
                highest = j;
            }
        }

        [arr[i], arr[highest]] = [arr[highest], arr[i]];
    }

    return arr;
}

function insertionSort(students) {
    const arr = [...students];

    for (let i = 1; i < arr.length; i++) {
        const current = arr[i];
        let j = i - 1;

        while (j >= 0 && (arr[j].average || 0) < (current.average || 0)) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = current;
    }

    return arr;
}

module.exports = {
    bubbleSort,
    selectionSort,
    insertionSort
};
