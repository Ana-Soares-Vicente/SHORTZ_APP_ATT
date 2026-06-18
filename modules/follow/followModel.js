const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Follow = sequelize.define('Follow', {
  followerId: { type: DataTypes.INTEGER, allowNull: false, unique: 'follows_unique' },
  followingId: { type: DataTypes.INTEGER, allowNull: false, unique: 'follows_unique' }
}, {
  timestamps: true,
  tableName: 'follows',
  underscored: true
});

module.exports = Follow;
