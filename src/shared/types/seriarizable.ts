type SerializablePrimitive = boolean | number | string | null | undefined;
type SerializablePrimitiveObject = {
  [member: string]: SerializablePrimitive | SerializablePrimitive[] | SerializablePrimitiveObject | SerializablePrimitiveObject[];
};
export type Serializable = SerializablePrimitiveObject;
export type SerializableRequest = Serializable | SerializablePrimitiveObject[];
