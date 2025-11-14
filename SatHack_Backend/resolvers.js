import db from "./firebase.js";

export const resolvers = {
  Query: {
    allSensorData: async () => {
      const snapshot = await db.ref("sensor_data").once("value");
      const data = snapshot.val();
      if (!data) return [];
      return Object.keys(data).map((id) => ({ id, ...data[id] }));
    },

    latestSensorData: async () => {
      const snapshot = await db.ref("sensor_data").limitToLast(1).once("value");
      const data = snapshot.val();
      if (!data) return null;
      const last = Object.entries(data)[0];
      return { id: last[0], ...last[1] };
    },
  },
};
