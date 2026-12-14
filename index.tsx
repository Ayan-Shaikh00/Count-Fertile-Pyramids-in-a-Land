
function countPyramids(grid: number[][]): number {
    const m = grid.length;
    const n = grid[0].length;

    function count(inverted: boolean): number {
        const dp = Array.from(
            { length: m },
            () => Array(n).fill(0)
        );

        let result = 0;

        for (let r = inverted ? m - 1 : 0;
             inverted ? r >= 0 : r < m;
             r += inverted ? -1 : 1) {

            for (let c = 0; c < n; c++) {
                if (grid[r][c] === 0) continue;

                const nextRow = r + (inverted ? 1 : -1);

                if (nextRow < 0 || nextRow >= m) {
                    dp[r][c] = 1;
                    continue;
                }

                if (c === 0 || c === n - 1) {
                    dp[r][c] = 1;
                    continue;
                }

                dp[r][c] = 1 + Math.min(
                    dp[nextRow][c - 1],
                    dp[nextRow][c],
                    dp[nextRow][c + 1]
                );

                result += dp[r][c] - 1;
            }
        }

        return result;
    }

    return count(false) + count(true);
}
