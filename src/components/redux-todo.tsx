"use client";
import { useDeleteUserMutation, useGetUserQuery } from "@/store/api/user.api";
import { GetUser, Idata } from "@/store/reducers/todo-slice";
import { AppDispatch } from "@/store/store";
import Image from "next/image";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

interface RootState {
  TodoSlice: {
    data: Idata[];
  };
}

export const ReduxTodo = () => {
  const { data, isLoading, refetch, isSuccess } = useGetUserQuery("");
  const [deleteUser, { isLoading: isLoadingDelete }] = useDeleteUserMutation();
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 40,
        }}
      >
        <div
          style={{
            border: "6px solid #f3f3f3",
            borderTop: "6px solid #3498db",
            borderRadius: "50%",
            width: 48,
            height: 48,
            animation: "spin 1s linear infinite",
          }}
        />
        <style>
          {`
          @keyframes spin {
            0% { transform: rotate(0deg);}
            100% { transform: rotate(360deg);}
          }
        `}
        </style>
        <span
          style={{
            marginTop: 16,
            color: "#3498db",
            fontWeight: 500,
            fontSize: 18,
          }}
        >
          Loading...
        </span>
      </div>
    );
  }
  return (
    <div>
      {data?.length > 0 &&
        data?.map((e: Idata) => {
          return (
            <div key={e.id}>
              <h1>{e.name}</h1>
              <h2>{e.desc}</h2>
              <h3>
                <img className="w-10" src={e.avatar} alt="" />
                {/* <Image width={200} height={200} src={e.avatar} alt="image" /> */}
              </h3>
              <button onClick={() => deleteUser(e.id)}>🗑️</button>
            </div>
          );
        })}
    </div>
  );
};
