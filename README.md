# BlueStore

A responsive file management app for uploading, organizing, searching, and sharing files. Built with Next.js and Appwrite, it includes email-based one-time-password sign-in and a storage dashboard for tracking uploaded and shared files.

## Stack

- Next.js App Router and React 19
- TypeScript
- Appwrite for Account, Databases, and Storage services
- Tailwind CSS for styling
- shadcn/ui components

## Features

| Area | What it does |
| --- | --- |
| Authentication | Creates accounts and signs users in with an email-based one-time password. |
| Dashboard | Summarizes storage usage and provides access to recent uploads. |
| Uploads | Uploads files up to 50 MB and previews upload progress. |
| File management | Renames, shares, downloads, and deletes files. |
| Search and sorting | Searches file names and sorts by creation date, name, or size. |
| Libraries | Groups uploaded files into documents, images, media, and other categories. |

### Desktop dashboard and upload

![Desktop dashboard and upload view](public/readme/Desktop_Upload.png)

### Desktop sign-in

![Desktop sign-in view](public/readme/Desktop_Signin.png)

### Mobile authentication flow and navigation

![Three mobile screenshots showing email sign-in, OTP entry, and the open navigation sidebar](public/readme/Mobile_flow.png)

### Mobile file actions

![Three mobile screenshots showing sorting options, the file actions menu, and the share dialog](public/readme/Mobile_File_actions.png)

### Desktop media tab

![Desktop media tab showing uploaded video and audio files](public/readme/Desktop_Media_tab.png)

## Technical breakdown

- **Routing and rendering:** Next.js App Router organizes the dashboard, file category pages, and authentication pages. The authenticated layout loads the current user before rendering the file manager.
- **Authentication:** Appwrite sends email-based one-time passwords. After verification, the Appwrite session is stored in an HTTP-only cookie and used for subsequent account requests.
- **File storage:** Appwrite Storage holds uploaded file contents. The files collection stores metadata such as name, type, size, owner, sharing emails, and the storage file ID.
- **Server actions:** Next.js server actions connect the UI to Appwrite for account, upload, search, rename, sharing, and delete operations.
- **Responsive interface:** Shared components and Tailwind CSS adapt the navigation, dashboard, and file views to desktop and mobile layouts.

## Getting started

### Prerequisites

- Node.js and npm
- An Appwrite project with an API endpoint, project ID, database, users collection, files collection, and storage bucket
- An Appwrite server API key with the permissions needed for account, database, and storage operations

### Installation

1. Clone the repository and enter the project directory:

   ```bash
   git clone <repository-url>
   cd web-file-manager
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` in the project root equal to the  `.env.example` and add your Appwrite values

   The `NEXT_PUBLIC_` values identify the Appwrite endpoint and resources. While `NEXT_APPWRITE_KEY` is a server-side secret.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

## Appwrite data model

The users collection stores a user's name, email, avatar, and Appwrite account ID. The files collection stores each file's name, category, extension, size, owner, shared user emails, storage file ID, and file URL. File contents are kept in the Appwrite Storage bucket.

## Project structure

```text
app/                  App Router layouts, dashboard, category, and auth pages
components/           File UI, navigation, forms, dialogs, and shared components
constants/            Navigation, file actions, sorting options, and limits
hooks/                Reusable client hooks
lib/actions/          Server actions for users and files
lib/appwrite/         Appwrite client setup and environment configuration
lib/utils.ts          File, date, and storage formatting helpers
public/assets/        Icons and image assets
public/readme/        README screenshots
types/                Shared TypeScript declarations
```
