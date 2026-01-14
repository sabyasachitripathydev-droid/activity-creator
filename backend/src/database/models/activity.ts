import { DataTypes, Model, Sequelize } from 'sequelize';
import type { Optional } from 'sequelize';

export interface ActivityAttributes {
  id: string;
  user_id: string;
  heading: string;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export type ActivityCreationAttributes = Optional<
  ActivityAttributes,
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'deletedAt'  
>;

export class Activity
  extends Model<ActivityAttributes, ActivityCreationAttributes>
  implements ActivityAttributes
{
  declare id: string;
  declare user_id: string;
  declare heading: string;
  declare content: string;  
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
  declare readonly deletedAt: Date | null;
  

  static initModel(sequelize: Sequelize): void {
    Activity.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        heading: {
          type: DataTypes.STRING(200),
          allowNull: false,
        },
        user_id: {
          type: DataTypes.STRING(128),
          allowNull: false          
        },
        content:{
            type:DataTypes.TEXT,
            allowNull:false
        }
      },
      {
        sequelize,
        tableName: 'activities',
        paranoid: true,
        timestamps: true,
        underscored: true,
      }
    );
  }
}
