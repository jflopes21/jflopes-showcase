/** Money is always whole cents, as in the product. */
export type Cents = number;
export type ShareType = 'mine' | 'split' | 'other';

export interface Purchase {
  id: 'p0' | 'p1' | 'p2';
  cents: Cents;
}
