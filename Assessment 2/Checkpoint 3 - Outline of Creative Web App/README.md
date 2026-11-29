## Purpose, Function and Intended Audience

### What's the purpose?

The main purpose of this web application is to centralise the development process of bespoke products for customers while making it easier to manage and track orders. At the moment, everything is being tracked in a Google Spreadsheet and a single Discord channel, which isn't great in a long-term point of view. I'm confident that with the set of skills I've learnt over the past few years, I should be able to build a web application that enables me to solve this problem.

### What's the intended function?

This web application will provide both customers and team members a secure platform, designed to improve the development process of bespoke products. This **will not** replace our existing [online store](https://jxmodifications.co.uk), however additional functionality may be added further down the line to connect the two platforms.


As mentioned above, information relating to custom orders are spread across platforms such as Discord, Google Sheets and external file-hosting services, making it significantly difficult to manage. My aim for this web application is to bring the most important part of the custom order process into one centralised application:

- Each developer will have their own account, allowing them to create and manage custom orders, and access tools relevant to their work.
- Customers will be able to securely login using Discord to view orders associated with their Discord account and access completed files directly through the website.


### What's the intended audience?

The primary audiences for this web application are **developers** and **customers**, with **management** having administrative access to manage permissions and oversee all operations from the dashboard.

## Proposed Technology Stack and Application Architecture

In this web application, I will be using the technology stack that we have been learning within our lectures: Svelte/Sveltekit and Express, as well as MongoDB for storing data.

Additionally, I will be using various JavaScript resources to enhance the user experience. Resources I have experimented with at the moment are as followed:

- **Discord OAuth:** This will handle user authentication and grant relevant permissions.
- **SwiperJS:** Used to visually enhance the application within my hero section.
- **GSAP:** Not experimented with yet, however it's something I would like to implement if I feel necessary and have enough time towards the end of the project.

## UI/UX Design Considerations

### User Interface
- **Colour scheme:**
    - Use colours that directly reflect our community's branding, whilst maintaining sufficient contrast to ensure information is readable.
    - Use consistent colours to represent different statuses, actions and notifications throughout the application.
- **Typography:**
    - Use fonts that are already present within our community to maintain consistency.
    - Use appropriate font sizes and weights to establish a clear visual hierarchy between headings, body text and supporting information.
    - Ensure text remains readable across different screen sizes.
- **Page Layouts:**
    - Two types of navigation bars have been experimented with to determine which provides the most effective layout, dependent on purpose.
    - Maintain a consistent page structure throughout the application.
    - Organise information into relevant sections to prevent the interface from becoming overcrowded.
- **Responsive Design:**
    - Ensure the application adapts appropriately to different screen sizes and resolutions.
    - Adjust navigation and page layouts where necessary to accommodate smaller devices.

### User Experience

- **Ease of Navigation:**
    - Provide a clear and intuitive navigation system, allowing users to access relevant sections of the application efficiently.
    - Clearly indicate which page the user is currently viewing.
- **Accessibility:**
    - Maintain sufficient colour contrast and readable font sizes.
    - Avoid relying solely on colours to communicate important information or statuses.
    - Consider keyboard navigation and descriptive labels for interactive elements.
- **Efficiency:**
    - Minimise the number of steps required to complete common tasks.
    - Utilise Discord OAuth2 to remove the requirement for users to create and manage separate accounts.
    - Automatically retrieve relevant user information where possible to reduce repetitive data entry.
- **Usability:**
    - Ensure forms and interactive elements are clearly labelled and easy to understand.
    - Provide confirmation prompts before users perform important or irreversible actions.
    - Maintain consistent functionality and behaviour across different sections of the application.

## Major Features and MVP

Originally, I had many features that I wanted to implement, however I've decided to put leave them behind for now to allow me to fully focus on features that really bring my web application to life and complete it's purpose.

- **Custom Order Tracking:**
    - Developers will be able to create, manage and track custom orders through their own dashboard, rather than relying on a large shared Google Sheet.

    - Customers that have an ongoing custom order through the website will be able to login, go to their dashboard and view their order stage. This can be updated by the developers, giving everyone greater visibility over the progress of an order.

- **Staff Dashboard:**
    - All staff members will have their own dashboard populated with relevant information connected to them such as their current orders, past orders and earnings.

- **Customer Portal & Downloads:**
    - All customers will have access to their own dashboard where they can view their current orders, past orders and more.

    - They will also be able to access downloadable files for their orders to prevent loss of completed files.

- **Automated Payment Links:**
    - Not something I've experimented with, however something I would like to implement if possible. When an order is created, both a Stripe and PayPal payment link will be generated using the information provided for that order.
    
    - The customer will then be able to view both payment options directly from their order page and choose whichever method they prefer. Once paid, it will automatically update on their dashboard as "Paid" and will update the developer assigned to the order.

    - This removes the need for developers to manually create payment requests through separate payment dashboards.

## Anticipated Challenges and Technical Obstacles

Since I started the development of this web application, I have encountered several problems that have caused me some headache when making progress. Some have been big issues that have made me think, whereas others have been so small I couldn't figure it for a while.

- **Discord OAuth Implementation:**
    - This took me a few days to get right after diving into the API's documentation. After lots of experimentation and research I finally got it working, allowing me to gather user data such as username's and avatars to display in the web application.

    - One thing I'm currently struggling with but know I will solve is how I will limit how specific users have different dashboards based on their Discord roles that are checked.
    
    - Example: Developers will only be able to access orders that are assigned to them, they won't be able to view anybody elses. On the other hand, Management will have access to view everything.

- **Providing Permanent Downloads for Customers:**
    - All my previous experience with development has been front-end (it's what I'm most confident with), but I have tasked myself with providing customers a portal where they are able to access and download completed files from their previous orders.

- **Everthing About Databases:**
    - Again, I'm most confident with front-end but glad I'm being pushed to learn something I've been wanting to do for years.

    - We've learnt in lectures how databases can be used within web applications to store data and I understand that, all I need to do now is convert what I know to be practical for my application's purpose and function correctly.

## Experiments Undertaken with Techniques and APIs

- **Discord OAuth Implementation:**
    - As demonstrated in the booked 1-1 on Friday 27th November, I've been experimenting with the way Discord's OAuth API works.

    - This is a requirement I've set myself for this project as everything be directly linked to our community Discord such as permissions, linking customers and orders together and much more.

    ![Early stages of testing Discord OAuth](image.png) 
    ![Discord OAuth in progress and authorising my account](image-3.png)
    ![Authorisation successsful and data being passed](image-2.png)

- **SwiperJS Implementation:**
    - I've implemented SwiperJS into my project to provide a clean, modern slideshow to my hero section to enhance the user experience and visual appearence.

    - I've had experience with this resource through previous projects from college, but needed to revisit documentation to remind me how it works and how Svelte interacts.

    ![Image of slideshow in hero section using SwiperJS](image-4.png)

## Learning Points from Independent Study

I've already spoke about what experiements I've carried out as these were all completed during my independent study, however I'll go over what I've learnt in each.

- **Discord OAuth Implementation:**
    - I've learnt that Discord OAuth requires the following scopes to retrieve information I needed:
        - `identify` to retrieve information such as the user's username, avatar, etc.
        - `guild.members.read` to retrieve a user's assigned server roles.

- **Confident with Prop-based Components:**
    - When starting the project, I've thought very hard about how I can make features within the web application more usable to prevent repeated code.

    - I've made lots of components such as cards, call to action banners and more that can be changed when calling it.

    ![Showcase of two different call to action banners](image-5.png)
    ![Code snippet of the prop-based components](image-6.png)

  I kind of yapped a little bit too much, apologies!
