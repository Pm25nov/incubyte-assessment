Feature: Parabank Sign Up and Login Flow

  Scenario: User registers, logs in and views account balance
    Given the user is on the Parabank homepage
    When the user registers with valid details
    And the user logs in with the registered credentials
    Then the account balance should be printed to console