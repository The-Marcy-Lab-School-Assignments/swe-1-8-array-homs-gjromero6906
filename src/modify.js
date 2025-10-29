const filterVipUsers = (users, vipUserIdsSet) => {
  const vipUserObjects = [];
  const filter=  users.filter(user =>vipUserIdsSet.has(user.id));
  vipUserObjects.push(...filter);
  return vipUserObjects;
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((current,mul) => current*mul,1)/nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
