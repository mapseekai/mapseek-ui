import {
  Test,
  TestError,
  TestErrorMessage,
  TestErrorStack,
  TestResults,
  TestResultsContent,
  TestResultsDuration,
  TestResultsHeader,
  TestResultsProgress,
  TestResultsSummary,
  TestSuite,
  TestSuiteContent,
  TestSuiteName,
} from "@/registry/ai-elements/test-results"
import type { LocalizedDemoProps } from "./types"

export function AiTestResultsOverviewDemo(_props: LocalizedDemoProps) {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <TestResults
        summary={{
          duration: 3245,
          failed: 2,
          passed: 12,
          skipped: 1,
          total: 15,
        }}
      >
        <TestResultsHeader>
          <TestResultsSummary />
          <TestResultsDuration />
        </TestResultsHeader>
        <div className="border-b border-border px-4 py-3">
          <TestResultsProgress />
        </div>
        <TestResultsContent>
          <TestSuite defaultOpen name="Authentication" status="passed">
            <TestSuiteName />
            <TestSuiteContent>
              <Test duration={45} name="should login with valid credentials" status="passed" />
              <Test duration={32} name="should reject invalid password" status="passed" />
              <Test duration={28} name="should handle expired tokens" status="passed" />
            </TestSuiteContent>
          </TestSuite>

          <TestSuite defaultOpen name="User API" status="failed">
            <TestSuiteName />
            <TestSuiteContent>
              <Test duration={120} name="should create new user" status="passed" />
              <Test duration={85} name="should update user profile" status="failed">
                <TestError>
                  <TestErrorMessage>Expected status 200 but received 500</TestErrorMessage>
                  <TestErrorStack>
                    {`  at Object.<anonymous> (src/user.test.ts:45:12)
  at Promise.then.completed (node_modules/jest/build/index.js:120:28)`}
                  </TestErrorStack>
                </TestError>
              </Test>
            </TestSuiteContent>
          </TestSuite>
        </TestResultsContent>
      </TestResults>
    </div>
  )
}
