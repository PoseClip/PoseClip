import { useSession, Plan } from '@/state/session';

/**
 * The seller plan a Pro-tools screen shows: the `?plan=Free|Pro` preview param
 * when given, else the signed-in session's plan.
 */
export function usePlan(param?: string | string[]): Plan {
  const sessionPlan = useSession((s) => s.plan);
  const raw = Array.isArray(param) ? param[0] : param;
  return raw === 'Free' || raw === 'Pro' ? raw : sessionPlan;
}
