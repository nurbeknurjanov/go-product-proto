import * as jspb from 'google-protobuf'

import * as google_protobuf_timestamp_pb from 'google-protobuf/google/protobuf/timestamp_pb'; // proto import: "google/protobuf/timestamp.proto"
import * as google_protobuf_any_pb from 'google-protobuf/google/protobuf/any_pb'; // proto import: "google/protobuf/any.proto"
import * as google_protobuf_struct_pb from 'google-protobuf/google/protobuf/struct_pb'; // proto import: "google/protobuf/struct.proto"
import * as google_protobuf_wrappers_pb from 'google-protobuf/google/protobuf/wrappers_pb'; // proto import: "google/protobuf/wrappers.proto"
import * as buf_validate_validate_pb from '../buf/validate/validate_pb'; // proto import: "buf/validate/validate.proto"


export class PaginationRequest extends jspb.Message {
  getPageNumber(): number;
  setPageNumber(value: number): PaginationRequest;

  getPageSize(): number;
  setPageSize(value: number): PaginationRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaginationRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PaginationRequest): PaginationRequest.AsObject;
  static serializeBinaryToWriter(message: PaginationRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaginationRequest;
  static deserializeBinaryFromReader(message: PaginationRequest, reader: jspb.BinaryReader): PaginationRequest;
}

export namespace PaginationRequest {
  export type AsObject = {
    pageNumber: number,
    pageSize: number,
  }
}

export class PaginationResponse extends jspb.Message {
  getTotal(): number;
  setTotal(value: number): PaginationResponse;

  getPageSize(): number;
  setPageSize(value: number): PaginationResponse;

  getPageNumber(): number;
  setPageNumber(value: number): PaginationResponse;

  getPageCount(): number;
  setPageCount(value: number): PaginationResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaginationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaginationResponse): PaginationResponse.AsObject;
  static serializeBinaryToWriter(message: PaginationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaginationResponse;
  static deserializeBinaryFromReader(message: PaginationResponse, reader: jspb.BinaryReader): PaginationResponse;
}

export namespace PaginationResponse {
  export type AsObject = {
    total: number,
    pageSize: number,
    pageNumber: number,
    pageCount: number,
  }
}

export class TokenResponse extends jspb.Message {
  getToken(): string;
  setToken(value: string): TokenResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TokenResponse): TokenResponse.AsObject;
  static serializeBinaryToWriter(message: TokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TokenResponse;
  static deserializeBinaryFromReader(message: TokenResponse, reader: jspb.BinaryReader): TokenResponse;
}

export namespace TokenResponse {
  export type AsObject = {
    token: string,
  }
}

export class Person extends jspb.Message {
  getName(): string;
  setName(value: string): Person;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Person.AsObject;
  static toObject(includeInstance: boolean, msg: Person): Person.AsObject;
  static serializeBinaryToWriter(message: Person, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Person;
  static deserializeBinaryFromReader(message: Person, reader: jspb.BinaryReader): Person;
}

export namespace Person {
  export type AsObject = {
    name: string,
  }
}

export class HelloMessage extends jspb.Message {
  getId(): number;
  setId(value: number): HelloMessage;

  getId2(): number;
  setId2(value: number): HelloMessage;

  getId3(): number;
  setId3(value: number): HelloMessage;

  getId4(): number;
  setId4(value: number): HelloMessage;

  getAnyproto(): google_protobuf_any_pb.Any | undefined;
  setAnyproto(value?: google_protobuf_any_pb.Any): HelloMessage;
  hasAnyproto(): boolean;
  clearAnyproto(): HelloMessage;

  getAnygovalue(): google_protobuf_struct_pb.Value | undefined;
  setAnygovalue(value?: google_protobuf_struct_pb.Value): HelloMessage;
  hasAnygovalue(): boolean;
  clearAnygovalue(): HelloMessage;

  getJsonvalue(): google_protobuf_struct_pb.Struct | undefined;
  setJsonvalue(value?: google_protobuf_struct_pb.Struct): HelloMessage;
  hasJsonvalue(): boolean;
  clearJsonvalue(): HelloMessage;

  getStatus(): Status;
  setStatus(value: Status): HelloMessage;

  getTime(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTime(value?: google_protobuf_timestamp_pb.Timestamp): HelloMessage;
  hasTime(): boolean;
  clearTime(): HelloMessage;

  getPerson(): Person | undefined;
  setPerson(value?: Person): HelloMessage;
  hasPerson(): boolean;
  clearPerson(): HelloMessage;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): HelloMessage.AsObject;
  static toObject(includeInstance: boolean, msg: HelloMessage): HelloMessage.AsObject;
  static serializeBinaryToWriter(message: HelloMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): HelloMessage;
  static deserializeBinaryFromReader(message: HelloMessage, reader: jspb.BinaryReader): HelloMessage;
}

export namespace HelloMessage {
  export type AsObject = {
    id: number,
    id2: number,
    id3: number,
    id4: number,
    anyproto?: google_protobuf_any_pb.Any.AsObject,
    anygovalue?: google_protobuf_struct_pb.Value.AsObject,
    jsonvalue?: google_protobuf_struct_pb.Struct.AsObject,
    status: Status,
    time?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    person?: Person.AsObject,
  }
}

export class TestMessage extends jspb.Message {
  getId(): number;
  setId(value: number): TestMessage;

  getStatus(): Status;
  setStatus(value: Status): TestMessage;

  getTime(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTime(value?: google_protobuf_timestamp_pb.Timestamp): TestMessage;
  hasTime(): boolean;
  clearTime(): TestMessage;

  getPerson(): Person | undefined;
  setPerson(value?: Person): TestMessage;
  hasPerson(): boolean;
  clearPerson(): TestMessage;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TestMessage.AsObject;
  static toObject(includeInstance: boolean, msg: TestMessage): TestMessage.AsObject;
  static serializeBinaryToWriter(message: TestMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TestMessage;
  static deserializeBinaryFromReader(message: TestMessage, reader: jspb.BinaryReader): TestMessage;
}

export namespace TestMessage {
  export type AsObject = {
    id: number,
    status: Status,
    time?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    person?: Person.AsObject,
  }
}

export enum Status { 
  STATUS_UNSPECIFIED = 0,
  STATUS_ACTIVE = 1,
  STATUS_BLOCKED = 2,
  STATUS_DELETED = 3,
}
