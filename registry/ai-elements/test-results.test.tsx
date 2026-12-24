import { renderToStaticMarkup } from "react-dom/server"
import { expect, it } from "vitest"
import {
  Test,
  TestError,
  TestErrorMessage,
  TestResults,
  TestResultsContent,
  TestResultsDuration,
  TestResultsHeader,
  TestResultsProgress,
  TestResultsSummary,
  TestSuite,
  TestSuiteContent,
  TestSuiteName,
} from "./test-results"

it("renders summary badges, suites, and error details", () => {
  const html = renderToStaticMarkup(
    <TestResults summary={{ passed: 12, failed: 2, skipped: 1, total: 15, duration: 3245 }}>
      <TestResultsHeader>
        <TestResultsSummary />
        <TestResultsDuration />
      </TestResultsHeader>
      <TestResultsProgress />
      <TestResultsContent>
        <TestSuite defaultOpen name="User API" status="failed">
          <TestSuiteName />
          <TestSuiteContent>
            <Test duration={85} name="should update user profile" status="failed">
              <TestError>
                <TestErrorMessage>Expected status 200 but received 500</TestErrorMessage>
              </TestError>
            </Test>
          </TestSuiteContent>
        </TestSuite>
      </TestResultsContent>
    </TestResults>,
  )

  expect(html).toContain('data-slot="test-results"')
  expect(html).toContain("12 passed")
  expect(html).toContain("2 failed")
  expect(html).toContain("3.25s")
  expect(html).toContain("Expected status 200 but received 500")
})
