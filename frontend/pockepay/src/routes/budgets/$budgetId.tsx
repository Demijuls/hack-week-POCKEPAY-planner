import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { budgetMutations, useBudget } from "../../hooks/useBudgets";
import { useMutation } from "@tanstack/react-query";
import { getToken } from "@clerk/react";
import { useState, type SubmitEventHandler } from "react";
import { put } from "../../adapters/api";

export const Route = createFileRoute("/budgets/$budgetId")({
  component: RouteComponent,
});

function RouteComponent() {
  const { budgetId } = Route.useParams();
  const { data, isLoading, isError, error } = useBudget(budgetId);
  const navigate = useNavigate();

  const [name, setName] = useState("");

  const deleteBudget = useMutation({
    ...budgetMutations.delete(),
    onSuccess: async () => {
      await navigate({ to: "/budgets" });
    },
  });

  if (isLoading) return <p>Is loading: {isLoading}</p>;
  if (isError) return <p>Error: {JSON.stringify(error)}</p>;

  const handleEdit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    put({
      path: `/budgets/${budgetId}`,
      data: {
        name,
      },
      token: (await getToken()) ?? "",
    });
  };

  return (
    <>
      <h1>Budget name: {data?.name}</h1>
      {/* {data?.description && <p>Description: {data?.description}</p>} */}
      <form onSubmit={handleEdit}>
        <fieldset>
          <fieldset>
            <label>
              Name:
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
          </fieldset>
          <fieldset>
            <label>
              Description:
              <input value={data?.description} id="description" />
            </label>
          </fieldset>

          <button type="submit">Submit</button>
        </fieldset>
      </form>

      <form
        className="destroy"
        onSubmit={async (event) => {
          event.preventDefault();
          if (confirm("Please confirm you want to delete this record.")) {
            deleteBudget.mutate({
              id: budgetId,
              token: (await getToken()) ?? "",
            });
          }
        }}
      >
        <button type="submit">Delete</button>
      </form>

      <pre>Data: {JSON.stringify(data, null, 2)}</pre>
    </>
  );
}
