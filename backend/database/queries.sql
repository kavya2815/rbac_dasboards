USE rbac_system;

-- View All Users

SELECT
Users.id,
Users.name,
Users.email,
Roles.role_name,
Users.account_status,
Users.last_login
FROM Users
JOIN Roles
ON Users.role_id=Roles.id;

------------------------------------------------

-- Dashboard Total Users

SELECT COUNT(*) AS TotalUsers
FROM Users;

------------------------------------------------

-- Active Users

SELECT COUNT(*) AS ActiveUsers
FROM Users
WHERE account_status='Active';

------------------------------------------------

-- Users By Role

SELECT
Roles.role_name,
COUNT(*) AS Total
FROM Users
JOIN Roles
ON Users.role_id=Roles.id
GROUP BY Roles.role_name;

------------------------------------------------

-- Login Statistics

SELECT
Users.name,
LoginHistory.login_time,
LoginHistory.logout_time
FROM LoginHistory
JOIN Users
ON LoginHistory.user_id=Users.id;

------------------------------------------------

-- Session Details

SELECT
Users.name,
Sessions.login_at,
Sessions.expires_at,
Sessions.is_active
FROM Sessions
JOIN Users
ON Sessions.user_id=Users.id;