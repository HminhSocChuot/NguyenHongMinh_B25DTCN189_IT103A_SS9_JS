function sapXepSoChan(arr) {
    let soChan = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            soChan.push(arr[i]);
        }
    }

    soChan.sort(function (a, b) {
        return a - b;
    });

    let index = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            arr[i] = soChan[index];
            index++;
        }
    }

    return arr;
};