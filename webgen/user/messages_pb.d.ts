import * as jspb from 'google-protobuf'

import * as common_messages_pb from '../common/messages_pb'; // proto import: "common/messages.proto"


export class UserRequest extends jspb.Message {
  getId(): number;
  setId(value: number): UserRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UserRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UserRequest): UserRequest.AsObject;
  static serializeBinaryToWriter(message: UserRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UserRequest;
  static deserializeBinaryFromReader(message: UserRequest, reader: jspb.BinaryReader): UserRequest;
}

export namespace UserRequest {
  export type AsObject = {
    id: number,
  }
}

export class User extends jspb.Message {
  getId(): number;
  setId(value: number): User;

  getName(): string;
  setName(value: string): User;

  getEmail(): string;
  setEmail(value: string): User;

  getPassword(): string;
  setPassword(value: string): User;

  getAge(): number;
  setAge(value: number): User;

  getStatus(): UserStatus;
  setStatus(value: UserStatus): User;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): User.AsObject;
  static toObject(includeInstance: boolean, msg: User): User.AsObject;
  static serializeBinaryToWriter(message: User, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): User;
  static deserializeBinaryFromReader(message: User, reader: jspb.BinaryReader): User;
}

export namespace User {
  export type AsObject = {
    id: number,
    name: string,
    email: string,
    password: string,
    age: number,
    status: UserStatus,
  }
}

export class FilterParams extends jspb.Message {
  getName(): string;
  setName(value: string): FilterParams;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): FilterParams.AsObject;
  static toObject(includeInstance: boolean, msg: FilterParams): FilterParams.AsObject;
  static serializeBinaryToWriter(message: FilterParams, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): FilterParams;
  static deserializeBinaryFromReader(message: FilterParams, reader: jspb.BinaryReader): FilterParams;
}

export namespace FilterParams {
  export type AsObject = {
    name: string,
  }
}

export class UsersRequest extends jspb.Message {
  getFilterParams(): FilterParams | undefined;
  setFilterParams(value?: FilterParams): UsersRequest;
  hasFilterParams(): boolean;
  clearFilterParams(): UsersRequest;

  getPaginationParams(): common_messages_pb.PaginationRequest | undefined;
  setPaginationParams(value?: common_messages_pb.PaginationRequest): UsersRequest;
  hasPaginationParams(): boolean;
  clearPaginationParams(): UsersRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UsersRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UsersRequest): UsersRequest.AsObject;
  static serializeBinaryToWriter(message: UsersRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UsersRequest;
  static deserializeBinaryFromReader(message: UsersRequest, reader: jspb.BinaryReader): UsersRequest;
}

export namespace UsersRequest {
  export type AsObject = {
    filterParams?: FilterParams.AsObject,
    paginationParams?: common_messages_pb.PaginationRequest.AsObject,
  }
}

export class UsersResponse extends jspb.Message {
  getUsersList(): Array<User>;
  setUsersList(value: Array<User>): UsersResponse;
  clearUsersList(): UsersResponse;
  addUsers(value?: User, index?: number): User;

  getPaginationParams(): common_messages_pb.PaginationResponse | undefined;
  setPaginationParams(value?: common_messages_pb.PaginationResponse): UsersResponse;
  hasPaginationParams(): boolean;
  clearPaginationParams(): UsersResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UsersResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UsersResponse): UsersResponse.AsObject;
  static serializeBinaryToWriter(message: UsersResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UsersResponse;
  static deserializeBinaryFromReader(message: UsersResponse, reader: jspb.BinaryReader): UsersResponse;
}

export namespace UsersResponse {
  export type AsObject = {
    usersList: Array<User.AsObject>,
    paginationParams?: common_messages_pb.PaginationResponse.AsObject,
  }
}

export enum UserStatus { 
  ZERO_VALUE_REQUIRED = 0,
  APPROVED_USER = 1,
  BANNED_USER = 2,
}
