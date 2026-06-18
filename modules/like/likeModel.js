const { DataTypes } = require("sequelize");
const sequelize = require("../../config/database");

const Like = sequelize.define("Like",
  {
    id:      { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    userId:  { type: DataTypes.INTEGER, allowNull: false, unique: 'idx_unique_like', references: { model: "users", key: "id" } },
    videoId: { type: DataTypes.INTEGER, allowNull: false, unique: 'idx_unique_like', references: { model: "videos", key: "id" } }
  },
  {
    tableName: "likes",
    timestamps: true,
    underscored: true
  }
);

module.exports = Like;
