import { StatusDisplay } from "@/components/status";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Expense AI - Status Check
          </h1>
          <p className="text-lg text-gray-600">
            Testing API integration with domain-based architecture
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <StatusDisplay />
        </div>

        <div className="mt-8 text-center">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-lg font-medium text-blue-900 mb-2">
              🎯 Implementation Details
            </h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Domain-based organization: status domain</li>
              <li>• Shared Axios instance with interceptors</li>
              <li>• React Query for caching and state management</li>
              <li>• TypeScript interfaces for type safety</li>
              <li>• Console logging for debugging</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
