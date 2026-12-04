// Cliente do servidor. A resposta é validada pelo contrato: o front nunca confia no formato.
import { HealthSchema, ROUTES, type Health } from '@case/contract';

export type Fetcher = (input: string) => Promise<Response>;

export async function getHealth(fetcher: Fetcher = (input) => fetch(input)): Promise<Health> {
  const response = await fetcher(ROUTES.health);
  if (!response.ok) {
    throw new Error(`O servidor respondeu ${response.status}.`);
  }
  return HealthSchema.parse(await response.json());
}
