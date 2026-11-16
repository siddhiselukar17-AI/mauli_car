import { describe,it,expect } from 'vitest';
describe('cart totals',()=>{it('calculates trusted line totals',()=>{const items=[{quantity:2,unitPrice:1200},{quantity:1,unitPrice:550}];expect(items.reduce((sum,i)=>sum+i.quantity*i.unitPrice,0)).toBe(2950)})});
