function laCapSoCong(arr) {
    if (arr.length < 2) {
        return true;
    }

    let hieu = arr[1] - arr[0];

    for (let i = 2; i < arr.length; i++) {
        if (arr[i] - arr[i - 1] !== hieu) {
            return false;
        }
    }

    return true;
}