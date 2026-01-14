import { Sequelize } from "sequelize";// Models
import { User } from "./models/user.js";
import { RefreshToken } from "./models/refresh-token.js";
import { Activity } from "./models/activity.js";
export const sequelize = new Sequelize(
  'activity_management',
  'root',
  '',
  {
    host: 'localhost',
    port: 3307,
    dialect: "mysql",
    logging: (msg) => console.log(msg),
    pool: {
      max: 10,
      min: 2,
      acquire: 30000,
      idle: 10000,
    },
    define: {
      timestamps: true,
      underscored: true,
      paranoid: true,
    },
  }
);

// ----------------------------------------
// Initialize Models
// ----------------------------------------
User.initModel(sequelize);
RefreshToken.initModel(sequelize);
Activity.initModel(sequelize);
// ----------------------------------------
// Model Relationships
// ----------------------------------------

// User -> RefreshToken (1:N)
User.hasMany(RefreshToken, { foreignKey: "user_id",as:"refreshtokens" });
RefreshToken.belongsTo(User, { foreignKey: "user_id", as:"user" });
// User -> Activity (1:N)
User.hasMany(Activity, { foreignKey: "user_id",as:"activities" });
Activity.belongsTo(User, { foreignKey: "user_id", as:"user" });
// ----------------------------------------
// Sequelize Connection Tester
// ----------------------------------------
export const testConnection = async function () {
  try {
    await sequelize.authenticate();
    console.log("Database authenticated successfully!");
    // logger.info("Database authenticated successfully!");
  } catch (err) {
    console.log("unable to authenticate database");
    // logger.error("Unable to authenticate database", err);
    throw new Error("Unable to authenticate database");
  }
};

// Export Database Object
export const db = {
  sequelize,  
  User,
  Activity  
};
