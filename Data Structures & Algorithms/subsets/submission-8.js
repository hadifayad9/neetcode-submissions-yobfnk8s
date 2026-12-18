class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        let subsets = [];
        let results = [];
        function dfs(i){
            if(i >= nums.length){
                results.push([...subsets]);
                return;
            }
            subsets.push(nums[i]);
            dfs(i + 1);
            subsets.pop();
            dfs(i + 1);
        }
        dfs(0);
        return results;
    }
}
