/* import { useEffect, useState } from "react";
import api from "../api/axios";
import type { Transaction } from "../types/Transaction";

type UseTransactionsOptions = {
    page?: number;
    limit?: number;
    type?: string;
    category?: string;
    from?: string;
    to?: string;
};

export function useTransactions(options: UseTransactionsOptions = {}) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [page, setPage] = useState(options.page || 1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const limit = options.limit || 5;

    useEffect(() => {
        const fetchTransactions = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await api.get("/transactions", {
                    params: {
                        page,
                        limit,
                        type: options.type,
                        category: options.category,
                        from: options.from,
                        to: options.to,
                    },
                });

                setTransactions(res.data.data);
                setTotal(res.data.total);
                setPages(res.data.pages);
            } catch (err) {
                setError("Error al cargar transacciones");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, [page, limit, options.type, options.category, options.from, options.to]);

    return {
        transactions,
        total,
        pages,
        page,
        setPage,
        loading,
        error,
    };
} */
import { useEffect, useState } from "react";
import api from "../api/axios";

export type Transaction = {
    _id: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;
    description: string;
};

type UseTransactionsOptions = {
    page: number;               // 🔁 controlado desde el componente
    limit?: number;
    type?: string;
    category?: string;
    from?: string;
    to?: string;
    key?: number;
};

export function useTransactions(options: UseTransactionsOptions) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [total, setTotal] = useState(0);
    const [pages, setPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const {
        page,
        limit = 5,
        type,
        category,
        from,
        to,
        key
    } = options;

    useEffect(() => {
        const fetchTransactions = async () => {
            setLoading(true);
            setError(null);
            try {
                let res
                if (type == "" || type == null || type == "income | expense") {

                    res = await api.get("/transactions", {
                        params: {
                            page,
                            limit,
                            category,
                            from,
                            to,
                        },
                    });
                } else {

                    res = await api.get("/transactions", {
                        params: {
                            page,
                            limit,
                            type,
                            category,
                            from,
                            to,
                        },
                    });
                }

                setTransactions(res.data.data);
                setTotal(res.data.total);
                setPages(res.data.pages);
            } catch (err) {
                setError("Error al cargar transacciones");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, [page, limit, type, category, from, to, key]);

    return {
        transactions,
        total,
        pages,
        loading,
        error,
    };
}
