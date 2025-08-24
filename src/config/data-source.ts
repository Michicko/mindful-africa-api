import { DataSource } from "typeorm";
import User from "../models/User";
import Therapist from "../models/Therapist";
import Patient from "../models/Patient";
import {
  DB,
  DB_HOST,
  DB_PASSWORD,
  DB_PORT,
  DB_USERNAME,
} from "../utils/constants";
import Quote from "../models/Quote";
import AnonymousShare from "../models/AnonymousShare";
import LiveSession from "../models/LiveSession";
import ScheduledSession from "../models/ScheduledSession";
import Community from "../models/Community";

const AppDataSource = new DataSource({
  type: "mysql",
  host: DB_HOST,
  port: DB_PORT ? +DB_PORT : 3307,
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB,
  synchronize: false,
  logging: true,
  entities: [
    User,
    Therapist,
    Patient,
    Quote,
    AnonymousShare,
    LiveSession,
    ScheduledSession,
    Community,
  ],
  subscribers: [],
  migrations: [],
});

module.exports = AppDataSource;
