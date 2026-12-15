# Budget planner

## Stack:

React + Typescript, TanStack, ASP.NET Core Web API, EF Core, Authentication with Clerk, etc., etc.

- **Extras**
  - **2FA with TOTP standard**
    - https://en.wikipedia.org/wiki/Time-based_one-time_password

### UI:

- https://headlessui.com/ or https://ruixen.com/
- Tailwind(?)

## Features:

- how important it is: Very, Nice, Wish
- how easy it is to implement: Easy, Ok, Hard
- how cool it is: Cool, Ok, Boring

### Features list:

## Scope:

### Crutial:

app must have and that you can implement within the first 30% of the deadline:

- Create personal budget
- Create group budget
- Choose from list of categories (dd)
- Create category manually (input form)
- Create expense without category manually (input form)
- Invite participants: by link or email invitation
- Choose currency for budgets
- Split expenses between users in group budget: evenly, by %, by specific amount, shares(assign weightings (like 2 shares vs. 1 share)), adjustments(set an extra amount for one person, everything else is split equally between everybody), itemized lists(assign individual and shared items from a receipt with tax and tip) (compute in different ways)
- Make everything protected(what a shocker)
- Plan group spendings
  - Connect it to splitting:
    - In advance: shows the planned spending
    - After adding the actual bills: factual adjustments and compares with plans

### Important:

app should have so it provides better value and you can implement within the first 60%:

- List of pre-defined expenses:
  - Personal and group: hotels, transport, food, activities, souvenirs, emergency
  - Specific seasonal/place-based expenses: gifts
- Notifications: when user spent 90% of budget, when 100%, when went over (toasts and messages)
- Add pictures of checks from places to both groups and personal budgets
- Duplicate expense from group to personal - checkbox "add to personal budget"
- Reimbursement: For refunds or reimbursements, when one person received a refund and needs to distribute it to others. See our article on refunds and reimbursements for more details(same as the splitwise).

### Nice-to-have extra features:

- Map with pins where user have been and how much money they spent there: personal total if user added location in the planner;
- List of pre-defined regular expenses:
  - Monthly fixed expenses: rent, transport, phone line, grocery and household shopping, vacations, eating out, entartainment, shopping, emergency expenses (allocated amount, if nt used, goes to savings)
  - Specific seasonal expenses: extra vacations, gifts, weddings, big purchases
  - Add links to google maps place
  - Graphics that shows spendings
  - Invite participants: by qr
  - ML: automatically put expenses to corresponding categories of budget when a check is added
  - Upload csv files (for examples, from bank)
  - Plan group spendings
  - Connect it to splitting:
    - Extra: shows how it affects your planned budgeting if you overspend
    - Extra: shows what you save when you underspend
    - Extra: asks if you want to send those money to investment/saving account

### Wishes:

- Map with pins where user have been and how much money they spent there: group total if a group was created with the location;
- Route price calculation: there're several API's vailable, including google maps, to calculate budget for public transportation or traveling by car based on current gas price
- Exel or pdf list to print with places and budgets table
- Access to bank accounts to pull the payments info
- - Have a visual list (simple table, with 1 picture from SoMe or GoogleMaps) of places with addresses and links to google map with addresses
-

### Stage plan:

### Mon, 14/12:

- Plan the work
- Scope and prio

### Tue, 15/12:

- User flows for core features
- Finish setting up up repo
- Finish setting up tech stack for FE and BE

- Database schema sketch
- Wireframes for main screens
- User registration BE and FE: sign up, log in, logout, success/error messages, toast messages
  - BE: POST: /user/register,
  - BE: GET: user/login, check proper cookie/JWT
  - BE: GET: remove the cookie/token or local storage
  - FE: Form from Clerk auth, reg: username, email, pass OR google reg, login: username/email and pass;

### Wed, 16/12:

- User flows for should-have features and extra features (only start and end points)
- Feature 1 BE&FE: Create and update a budget page
  - BE: POST: /budgets/create

  - FE: Page with short form and button <Create />
  - FE: Form: Name, dd: personal or group, dd: add categories in budget, if group: invite friends by email;
  - FE: 2 filters: personal/group

- Feature 2 BE&FE: Update created budget
  - BE: DELETE: /budgets/delete/${id}
  - BE: PUSH: budgets/${id}/change?=name&category
  - BE: GET: budgets/${id}
  - BE: Add participants: POST: /budgets/${id}/add/${userId}
  - BE: Delete participants: DELETE: /budgets/${id}/add/${userId}
  - BE: Add links to google maps locations: /budgets/change?=add-link

- Feature 3 BE&FE: Create&Update group budget
