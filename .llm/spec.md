# Kenney Asset Viewer

# CORE RULES
- Never commit without the commander asking you to

## Goal

Create an asset viewer that will generate a data structure based on the kenney asset directroies
and build a viewer we can use to easily browse the assets available 
We want lots of quality of life features like open in explorer, zooming in, searching the list, filtering

## Technology

Typescript / React / Node (for client scripts) / Vite / antd (components)

**Expertise**
You are a TypeScript and React expert and you understand the best approach to building an elegantly architected codebase.
You are an antd expert and you can use ant-design techniques to generate an experience that is accessible and pleasant to use.
We should have an intuitive user interface with box-shadow enhancements for depth and comprehensive usage of antd components
https://ant.design/
https://ant.design/components/overview/

## Phase 1: Build a file crawler and a data structure

Goal: Create data structures we can use to generate the experience

I have a real example here: ./Kenney Game Assets All-in-1 3.0.0/
we can use this as the test folder, just read-only don't make any changes to that folder.

We need a data structure derived from the folder/file tree 
The user should specify where the tree is so we can traverse it and build the structure
Let's create scripts that can be run on the client `npm run` commands to start for now

**Exit criteria**
we have a data structure we can use to generate the experience using actual assets.

## Phase 2: Build a browsing experience using React, Typescript and antd.

Goal: Create an experience that can be run, launched, or that uses an index.html file and a bundle.

I think I prefer the index.html file, but, let's consider options.

Using the data structure from Phase 1 let's derive an experience knowing where all the assets in the kenney asset packs are
We should generate a searchable, indexable and optimized data structure for the following features

- Asset Search
- Search Filters for Asset Search
- Ability to see the preview/zoom in/sample images 
- Asset viewer explore ways to view all the assets

Given we are experts here let's explore options and update the spec as we go

## Phase 3: User interface refinements

Goals: 
- asset viewer home page uses the preview images to display what is in the asset pack
- create a pleasant user interface that is easy to browse
- image must be zoomable, (I think just using antd Image as it already has a zoom feature)

## Phase 4: Single HTML Bundle with Embedded Asset Structure

Goal: Create a self-contained kenney-viewer.html file that contains the entire application with embedded asset data structure

The final output should be a single HTML file named `kenney-viewer.html` (instead of index.html) that:
- Contains the complete application bundle (HTML, CSS, JS)
- Has the asset data structure embedded directly in the HTML file
- Includes version information for the kenney asset collection being viewed
- Serves as the final distribution bundle for different Kenney asset releases

**Technical Requirements:**
- Single HTML file output: `kenney-viewer.html`
- Embedded asset structure with version metadata
- Self-contained - no external dependencies or API calls needed
- Version-aware - each HTML file is tied to a specific Kenney asset collection version
- Release-ready - each version becomes a distinct release artifact

**Exit criteria:**
We have a single HTML file that can be opened in any browser and provides the full asset viewing experience with a specific version of Kenney assets embedded within it.







