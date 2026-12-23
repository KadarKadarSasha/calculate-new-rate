/**
 * Функція для оновлення рейтингу у переможця
 *
 * @param {number} winnerRate - рейтинг переможця
 * @param {number} loserRate - рейтинг переможеного
 * @returns {number} - новий рейтинг переможця і округлений до десяткового дробу
 */
function calculateNewRate(winnerRate, loserRate) {
    if (
        typeof winnerRate !== 'number' ||
        typeof loserRate !== 'number' ||
        Number.isNaN(winnerRate) ||
        Number.isNaN(loserRate) ||
        winnerRate < 0 ||
        loserRate < 0
    ) {
        return NaN;
    }

    if (winnerRate === 0) {
        winnerRate = loserRate;
    } else if (loserRate === 0) {
    } else if (winnerRate - loserRate >= 0 && winnerRate - loserRate <= 2) {
        winnerRate += 2;
    } else if (winnerRate - loserRate > 2 && winnerRate - loserRate < 20) {
        winnerRate += 1;
    } else if (winnerRate < loserRate) {
        winnerRate += (loserRate - winnerRate + 5) / 3;
    }
    return Number(winnerRate.toFixed(1));
}

console.log(calculateNewRate(10, 10));
console.log(calculateNewRate(13, 10));
console.log(calculateNewRate(30, 10));
console.log(calculateNewRate(10, 13));
console.log(calculateNewRate(0, 15));
console.log(calculateNewRate(10, 0));
console.log(calculateNewRate('10', 5));
