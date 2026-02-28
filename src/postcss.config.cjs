module.exports = {
  plugins: {
    "postcss-pxtorem": {
      rootValue: 37.5, // 设计稿 375px 时，1rem = 37.5px
      propList: ["*"], // 所有属性都转换
    },
  },
};
