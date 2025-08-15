"use client";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { pingApi } from "@/store/slices/pingSlice";
import { Card } from "@/components/ui/Card";

export default function Dashboard() {
  const { status, message } = useAppSelector(s => s.ping);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(pingApi());
  }, [dispatch]);

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <Card title="Status da API">
        <p className="text-sm text-slate-300">Status: <b>{status}</b></p>
        <p className="text-sm text-slate-300">Mensagem: <b>{message}</b></p>
      </Card>
    </section>
  );
}
