'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, Order } from '../../../lib/api';

export default function CheckoutSuccess() {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let current = true;
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) { setError('No order was specified. Check your order history.'); return; }
    api.order(id).then(value => { if (current) setOrder(value); })
      .catch(err => { if (current) setError(err instanceof Error ? err.message : 'Unable to verify this order.'); });
    return () => { current = false; };
  }, []);
  if (error) return <div className="mx-auto max-w-2xl px-5 py-24 text-center"><h1 className="font-display text-3xl font-bold">Unable to confirm this order</h1><p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p><Link href="/account" className="mt-6 inline-block font-semibold text-rust">Sign in or view order history</Link></div>;
  if (!order) return <p role="status" className="mx-auto max-w-2xl px-5 py-24 text-center">Verifying your order…</p>;
  const cancelled = order.status === 'cancelled';
  return <div className="mx-auto max-w-2xl px-5 py-24 text-center">
    <div aria-hidden="true" className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl ${cancelled ? 'bg-red-100 text-red-700' : 'bg-moss/15 text-moss'}`}>{cancelled ? '×' : '✓'}</div>
    <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-rust">{cancelled ? 'Order cancelled' : 'Demo order confirmed'}</p>
    <h1 className="mt-3 font-display text-5xl font-bold">{cancelled ? 'This order was cancelled.' : 'You’re all set.'}</h1>
    <p className="mx-auto mt-5 max-w-lg text-black/60">{cancelled ? 'View the order details for its current status.' : 'Your demo order was saved successfully. No real payment was processed.'}</p>
    <p className="mt-6 break-all rounded-xl bg-white p-4 font-mono text-sm">Order ID: {order._id}</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <Link href={`/account/orders/${order._id}`} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white">View order details</Link>
      <Link href="/account" className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold">View order history</Link>
      <Link href="/catalog" className="rounded-full border border-black/15 px-6 py-3 text-sm font-semibold">Continue shopping</Link>
    </div>
  </div>;
}
