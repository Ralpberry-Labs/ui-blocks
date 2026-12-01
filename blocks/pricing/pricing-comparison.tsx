type Row = { feature: string; values: (boolean | string)[] }

const DEFAULT_PLANS = ['Free', 'Pro', 'Business']
const DEFAULT_ROWS: Row[] = [
  { feature: 'Projects', values: ['3', 'Unlimited', 'Unlimited'] },
  { feature: 'Team members', values: ['1', '10', 'Unlimited'] },
  { feature: 'Custom domains', values: [false, true, true] },
  { feature: 'Version history', values: ['7 days', '90 days', 'Unlimited'] },
  { feature: 'SSO (SAML)', values: [false, false, true] },
  { feature: 'Priority support', values: [false, true, true] },
]

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="text-emerald-600">
        <span aria-hidden="true">&#10003;</span>
        <span className="sr-only">Included</span>
      </span>
    )
  if (value === false)
    return (
      <span className="text-zinc-400">
        <span aria-hidden="true">&mdash;</span>
        <span className="sr-only">Not included</span>
      </span>
    )
  return <span>{value}</span>
}

export default function PricingComparison({ plans = DEFAULT_PLANS, rows = DEFAULT_ROWS }: { plans?: string[]; rows?: Row[] }) {
  return (
    <section className="bg-white px-6 py-16 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl overflow-x-auto">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <caption className="mb-6 text-left text-2xl font-semibold text-zinc-900 dark:text-white">Compare plans</caption>
          <thead>
            <tr className="border-b border-zinc-200 dark:border-zinc-800">
              <th scope="col" className="py-3 pr-4 font-medium text-zinc-500">
                Feature
              </th>
              {plans.map((plan) => (
                <th key={plan} scope="col" className="px-4 py-3 text-center font-semibold text-zinc-900 dark:text-white">
                  {plan}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {rows.map((row) => (
              <tr key={row.feature}>
                <th scope="row" className="py-3 pr-4 font-normal text-zinc-700 dark:text-zinc-300">
                  {row.feature}
                </th>
                {row.values.map((value, i) => (
                  <td key={plans[i]} className="px-4 py-3 text-center text-zinc-900 dark:text-white">
                    <Cell value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
