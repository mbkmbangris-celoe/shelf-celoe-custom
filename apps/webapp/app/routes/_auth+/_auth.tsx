import { Link, useMatches, Outlet } from "react-router";
import { ErrorContent } from "~/components/errors";
import SubHeading from "~/components/shared/sub-heading";
import { appendToMetaTitle } from "~/utils/append-to-meta-title";

export const loader = () => null;

export const meta = () => [
  { title: appendToMetaTitle("CELOE Asset Management") },
];

export default function App() {
  const matches = useMatches();

  const data = matches[matches.length - 1].data as {
    title?: string;
    subHeading?: string;
  };

  const { subHeading } = data;

  return (
    <main className="flex h-screen">
      <div className="flex size-full flex-col items-center justify-center p-6 lg:p-10">
        <div className="mb-12 text-center">
          <Link to="/" reloadDocument>
            <img
              src="/static/images/shelf-symbol.png"
              alt="CELOE Logo"
              className="mx-auto mb-8 h-24 object-contain"
            />
          </Link>

          <h1 className="mb-2 text-4xl font-bold">CELOE Asset Management</h1>

          <p className="mb-8 text-gray-500">
            Learning Content & Asset Management System
          </p>

          {subHeading && (
            <SubHeading className="max-w-md">{subHeading}</SubHeading>
          )}
        </div>

        <div className="w-[360px]">
          <Outlet />
        </div>
      </div>

      <aside className="relative hidden h-full flex-col items-end justify-end p-8 lg:flex lg:w-[700px] xl:w-[900px]">
        <img
          className="absolute inset-0 size-full max-w-none object-cover"
          src="/static/images/auth-cover.webp"
          alt="Telkom University"
        />

        <div className="absolute inset-0 bg-black/20" />
      </aside>
    </main>
  );
}

export const ErrorBoundary = () => <ErrorContent />;
