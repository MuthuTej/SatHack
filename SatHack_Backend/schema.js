import { gql } from "apollo-server";

export const typeDefs = gql`
  type SensorData {
    id: ID!
    temperature: Float
    humidity: Float
    timestamp: String
  }

  type Query {
    allSensorData: [SensorData]
    latestSensorData: SensorData
  }
`;
