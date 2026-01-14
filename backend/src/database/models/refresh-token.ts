import { DataTypes, Model, Sequelize } from 'sequelize';
import type { Optional } from 'sequelize';

export interface RefreshTokenAttributes {
  id: string;
  user_id: string;
  hashed_token: string;
  expires_at: Date;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date | null;
}

export type RefreshTokenCreationAttributes = Optional<
  RefreshTokenAttributes,
  | 'id'
  | 'createdAt'
  | 'updatedAt'
  | 'deletedAt'  
>;

export class RefreshToken
  extends Model<RefreshTokenAttributes, RefreshTokenCreationAttributes>
  implements RefreshTokenAttributes
{
  declare id: string;
  declare user_id: string;
  declare hashed_token: string;
  declare expires_at: Date;  
  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
  declare readonly deletedAt: Date | null;
  

  static initModel(sequelize: Sequelize): void {
    RefreshToken.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        hashed_token: {
          type: DataTypes.TEXT,
          allowNull: false,
        },
        user_id: {
          type: DataTypes.STRING(128),
          allowNull: false          
        },
        expires_at:{
            type:DataTypes.DATE,
            allowNull:false
        }
      },
      {
        sequelize,
        tableName: 'refresh_tokens',
        paranoid: true,
        timestamps: true,
        underscored: true,
      }
    );
  }
}
