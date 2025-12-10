import { Model, Optional, DataTypes } from "sequelize";
import { sequelize } from "../lib/db.connect";

export interface UserAttributes {
    id: number;
    username: string;
    firstName: string;
    lastName: string;
    age: number;
    email: string;
    password: string;
    isVerify: boolean;
    otp?: number | null;
    otp_time: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserCreationAttributes extends Optional<UserAttributes, "id" | "otp"> { }

export class User extends Model<UserAttributes, UserCreationAttributes>
    implements UserAttributes {
    declare public id: number;
    declare public username: string;
    declare public firstName: string;
    declare public lastName: string;
    declare public age: number;
    declare public email: string;
    declare public password: string;
    declare public isVerify: boolean;
    declare public otp?: number;
    declare public otp_time: number;
    declare public createdAt: Date;
    declare public updatedAt: Date;


    toJSON() {
        const { password, ...rest } = this.get();
        return {
            id: rest.id,
            username: rest.username,
            firstName: rest.firstName,
            lastName: rest.lastName,
            age: rest.age,
            email: rest.email,
            otp: rest.otp,
            otp_time: rest.otp_time,
            isVerify: rest.isVerify,
            createdAt: rest.createdAt,
            updatedAt: rest.updatedAt
        };
    }
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        age: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            unique: true
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        isVerify: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        otp: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        otp_time: {
            type: DataTypes.BIGINT,
        },
        createdAt: {
            type: DataTypes.DATE,
        },
        updatedAt: {
            type: DataTypes.DATE,
        }
    },
    {
        tableName: "users",
        sequelize,
    }
);
