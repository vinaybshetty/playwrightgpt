Feature: Playwright website navigation
  As a visitor
  I want to open the Playwright website
  So I can navigate to the docs page

  Scenario: Open homepage and go to Get started
    Given I am on the Playwright homepage
    When I click the Get started link
    Then I should see the Playwright docs intro page
