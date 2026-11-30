Summary:
## Technical Analysis: Website Architecture and Side-Scrolling Mechanism
**Context**
An analysis of a Next.js-based website to determine its architectural composition and the technical implementation of its horizontal (side-scrolling) navigation.
**Diagnostics**
The following structural and styling attributes were identified:
| Element | Computed Display | Position | Overflow | Dimensions |
| :--- | :--- | :--- | :--- | :--- |
| html | block | static | visible | 1263 x 1080 |
| body | block | static | visible | 1263 x 1080 |
| div#__next | block | static | visible | 1263 x 1080 |
| div#__next > div:nth-child(2) | block | fixed | hidden | 1263 x 1080 |
**Actionable Findings**
*   **Framework:** The site is built using **Next.js**, evidenced by the div#__next root container and standard Next.js script chunks (e.g., webpack.js, framework.js, _app.js).
*   **Rendering Engine:** The primary visual content is rendered within a single <canvas> element (1894x1620 internal resolution) nested inside a fixed-position container. This indicates a **WebGL-based experience** rather than traditional DOM-based layout.
*   **Scrolling Logic:** 
    *   The body and html elements have no scrollable height (1080px height vs. 1080px scrollHeight).
    *   The side-scrolling effect is not achieved through native CSS horizontal overflow. Instead, the application likely intercepts wheel or touchmove events to update the internal state of the WebGL scene.
    *   The main viewport is locked (position: fixed; overflow: hidden), common in high-end creative sites using libraries like GSAP, Three.js, or Lenis to handle "virtual scrolling."
**Technical Guidance**
To replicate or modify this behavior in the source code, focus on the WebGL/Canvas controller rather than CSS layout:
`````js
// Example of how virtual scrolling often intercepts input 
// to drive canvas-based transitions:
window.addEventListener('wheel', (e) => {
  // Instead of scrolling the page, update a 'progress' value 
  // used to translate objects inside the WebGL scene.
  const delta = e.deltaY;
  virtualScrollPosition += delta;

  // Update Three.js/WebGL camera or object positions
  updateCanvasScene(virtualScrollPosition);
}, { passive: false });
````
**Optimization Note:** The <canvas> is currently scaled via CSS (width: 1263px) but maintains a higher internal resolution. Ensure devicePixelRatio` is correctly handled in the source code to maintain sharpness on Retina displays without unnecessary performance overhead.
*Note: The code fixes and findings above were identified on a live page in DevTools. When applying them to your codebase, please adapt them to your project's specific technical stack (e.g., Tailwind CSS classes, CSS modules, framework components) rather than applying them as literal CSS overrides.*



# Exported Chat from Chrome DevTools AI Assistance

**Export Timestamp (UTC):** 2026-07-23T07:52:26.012Z

---

## User

How is this website build up and how does the front-end/ side-scrolling work?

## AI

### Analyzing data

**Data used:**
````
* Element's uid is 95.
* Its selector is `body`
* It has 4 child element nodes: `noscript` (uid=96), `div#__next` (uid=97), `script#__NEXT_DATA__` (uid=215), `next-route-announcer` (uid=216)
* It doesn't have any child text nodes
* It has a previous sibling and it is an element (uid=42) node
* Its parent's selector is `html` (uid=39)
* Its parent is an element node
* Its parent has 4 child element nodes: `script` (uid=40), `script` (uid=41), `head` (uid=42), `body` (uid=95)
````

### Reading computed and source styles

Checking the styles of the body and the main container to understand the layout and how side-scrolling might be implemented.

**Code executed:**
```
getStyles([95,97], ["display","position","overflow","width","height","flex-direction","grid-template-columns"])
```

**Data returned:**
```
{
  "95": {
    "computed": {
      "display": "block",
      "position": "static",
      "width": "1263px",
      "height": "1080px",
      "flex-direction": "row",
      "grid-template-columns": "none"
    },
    "authored": {
      "width": "100%",
      "height": "100%",
      "display": "block"
    }
  },
  "97": {
    "computed": {
      "display": "block",
      "position": "static",
      "width": "1263px",
      "height": "1080px",
      "flex-direction": "row",
      "grid-template-columns": "none"
    },
    "authored": {
      "width": "100%",
      "height": "100%",
      "display": "block"
    }
  }
}
```

### Inspecting #__next and scroll settings

Inspecting the children of #__next and global scroll settings to understand the structure and scrolling behavior.

**Code executed:**
```
const nextDiv = document.querySelector('#__next');
const children = Array.from(nextDiv.children).map(el => ({
  tagName: el.tagName,
  className: el.className,
  id: el.id,
  uid: el.__uid // Assuming I can track them or just look at selectors
}));

const scrollInfo = {
  windowScrollX: window.scrollX,
  windowScrollY: window.scrollY,
  bodyOverflow: window.getComputedStyle(document.body).overflow,
  htmlOverflow: window.getComputedStyle(document.documentElement).overflow
};

const data = {
  nextChildren: children,
  scrollInfo: scrollInfo
};
```

**Data returned:**
```
{"nextChildren":[{"tagName":"DIV","className":"","id":""},{"tagName":"DIV","className":"","id":""}],"scrollInfo":{"windowScrollX":0,"windowScrollY":0,"bodyOverflow":"visible","htmlOverflow":"visible"}}
```

### Inspecting #__next children details

Digging deeper into the children of #__next to find the scroll container or layout wrapper.

**Code executed:**
```
const nextDiv = document.querySelector('#__next');
const firstChild = nextDiv.children[0];
const secondChild = nextDiv.children[1];

const data = {
  firstChild: {
    tagName: firstChild?.tagName,
    className: firstChild?.className,
    id: firstChild?.id,
    childrenCount: firstChild?.childElementCount,
    rect: firstChild?.getBoundingClientRect(),
    styles: firstChild ? window.getComputedStyle(firstChild) : null
  },
  secondChild: {
    tagName: secondChild?.tagName,
    className: secondChild?.className,
    id: secondChild?.id,
    childrenCount: secondChild?.childElementCount,
    rect: secondChild?.getBoundingClientRect(),
    styles: secondChild ? window.getComputedStyle(secondChild) : null
  }
};

// Filter styles for brevity
if (data.firstChild.styles) {
    data.firstChild.computedStyles = {
        display: data.firstChild.styles.display,
        position: data.firstChild.styles.position,
        width: data.firstChild.styles.width,
        height: data.firstChild.styles.height,
        overflow: data.firstChild.styles.overflow,
        transform: data.firstChild.styles.transform
    };
    delete data.firstChild.styles;
}
if (data.secondChild.styles) {
    data.secondChild.computedStyles = {
        display: data.secondChild.styles.display,
        position: data.secondChild.styles.position,
        width: data.secondChild.styles.width,
        height: data.secondChild.styles.height,
        overflow: data.secondChild.styles.overflow,
        transform: data.secondChild.styles.transform
    };
    delete data.secondChild.styles;
}
```

**Data returned:**
```
Error: Could not stringify the object[object Object]
```

### Analyzing #__next children structure

Getting details about the children of #__next to identify the main layout structure and potential scroll containers.

**Code executed:**
```
const nextDiv = document.querySelector('#__next');
const children = Array.from(nextDiv.children).map(el => {
  const styles = window.getComputedStyle(el);
  return {
    tagName: el.tagName,
    className: el.className,
    id: el.id,
    rect: el.getBoundingClientRect().toJSON(),
    computedStyles: {
      display: styles.display,
      position: styles.position,
      width: styles.width,
      height: styles.height,
      overflow: styles.overflow,
      transform: styles.transform,
      top: styles.top,
      left: styles.left
    }
  };
});

const data = {
  nextChildren: children,
  windowHeight: window.innerHeight,
  windowWidth: window.innerWidth
};
```

**Data returned:**
```
{"nextChildren":[{"tagName":"DIV","className":"","id":"","rect":{"x":0,"y":0,"width":1263,"height":0,"top":0,"right":1263,"bottom":0,"left":0},"computedStyles":{"display":"block","position":"static","width":"1263px","height":"0px","overflow":"visible","transform":"none","top":"auto","left":"auto"}},{"tagName":"DIV","className":"","id":"","rect":{"x":0,"y":0,"width":1263,"height":1080,"top":0,"right":1263,"bottom":1080,"left":0},"computedStyles":{"display":"block","position":"fixed","width":"1263px","height":"1080px","overflow":"hidden","transform":"none","top":"0px","left":"0px"}}],"windowHeight":1080,"windowWidth":1263}
```

### Exploring fixed container contents

The second child of #__next is fixed and takes up the full screen with overflow: hidden. This is a common pattern for custom scroll implementations (like GSAP or Lenis). I need to see what's inside to find the moving parts.

**Code executed:**
```
const secondChild = document.querySelector('#__next > div:nth-child(2)');
const descendants = Array.from(secondChild.querySelectorAll('*')).slice(0, 20).map(el => {
    const styles = window.getComputedStyle(el);
    return {
        tagName: el.tagName,
        className: el.className,
        rect: el.getBoundingClientRect().toJSON(),
        transform: styles.transform,
        position: styles.position,
        display: styles.display
    };
});

const data = {
    descendants: descendants
};
```

**Data returned:**
```
{"descendants":[{"tagName":"DIV","className":"","rect":{"x":0,"y":0,"width":1263,"height":1080,"top":0,"right":1263,"bottom":1080,"left":0},"transform":"none","position":"static","display":"block"},{"tagName":"CANVAS","className":"","rect":{"x":0,"y":0,"width":1263,"height":1080,"top":0,"right":1263,"bottom":1080,"left":0},"transform":"none","position":"static","display":"block"}]}
```

### Checking scripts and page scroll height

Checking scripts to identify libraries (like GSAP, Three.js, etc.) and checking total page height to see if there's a "ghost" scrollable area.

**Code executed:**
```
const data = {
    scripts: Array.from(document.querySelectorAll('script')).map(s => ({
        src: s.src,
        id: s.id,
        textContent: s.textContent.substring(0, 100)
    })),
    bodyHeight: document.body.scrollHeight,
    htmlHeight: document.documentElement.scrollHeight
};
```

**Data returned:**
```
{"scripts":[{"src":"https://www.googletagmanager.com/gtag/js?id=G-2Z1KX6D7D7&cx=c&gtm=4e67l1","id":"","textContent":""},{"src":"https://www.googletagmanager.com/gtm.js?id=GTM-5CZK32G&gtm_auth=&gtm_preview=&gtm_cookies_win=x","id":"","textContent":""},{"src":"","id":"","textContent":"\n      (function(w,d,s,l,i){w[l]=w[l]||[];\n        w[l].push({'gtm.start': new Date().getTime(),even"},{"src":"https://hadaka.jp/_next/static/chunks/polyfills-78c92fac7aa8fdd8.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/webpack-ed59fd7da769982e.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/framework-b8813d00b1d54843.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/main-c0c9e3ed2376ac44.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/pages/_app-df618f2acab0f02c.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/fde15935-d5b019e57c7d8ede.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/392-d6e6ed0eb1ce69e4.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/200-b7bc4701b090b89e.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/chunks/pages/index-483a76f1a1e2313b.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/EF0gUIjYO0ciHxop36Ftg/_buildManifest.js","id":"","textContent":""},{"src":"https://hadaka.jp/_next/static/EF0gUIjYO0ciHxop36Ftg/_ssgManifest.js","id":"","textContent":""},{"src":"","id":"__NEXT_DATA__","textContent":"{\"props\":{\"pageProps\":{\"title\":\"Index\"},\"__N_SSG\":true},\"page\":\"/\",\"query\":{},\"buildId\":\"EF0gUIjYO0c"}],"bodyHeight":1080,"htmlHeight":1080}
```

### Checking canvas details

The site seems to be using Next.js. However, I only see a CANVAS in the main view. This suggests the site might be a WebGL-based experience (possibly using Three.js or similar) where the side-scrolling isn't traditional DOM scrolling but rather a transition within the WebGL scene.

**Code executed:**
```
const data = {
    canvasCount: document.querySelectorAll('canvas').length,
    canvasDetails: Array.from(document.querySelectorAll('canvas')).map(c => ({
        width: c.width,
        height: c.height,
        style: c.style.cssText
    }))
};
```

**Data returned:**
```
{"canvasCount":1,"canvasDetails":[{"width":1894,"height":1620,"style":"display: block; width: 1263px; height: 1080px;"}]}
```

### Re-checking overflow and event potential

Double checking overflow properties. If the page doesn't have a scrollbar but reacts to the mouse wheel, it's likely intercepting the `wheel` event to move things inside the canvas or a container.

**Code executed:**
```
const data = {
    wheelListeners: "Check window and document for wheel/scroll events via console if possible, but I will check for hidden overflow on body/html again and look for any 'scroller' divs.",
    htmlStyles: window.getComputedStyle(document.documentElement).overflow,
    bodyStyles: window.getComputedStyle(document.body).overflow,
    nextStyles: window.getComputedStyle(document.getElementById('__next')).overflow
};
```

**Data returned:**
```
{"wheelListeners":"Check window and document for wheel/scroll events via console if possible, but I will check for hidden overflow on body/html again and look for any 'scroller' divs.","htmlStyles":"visible","bodyStyles":"visible","nextStyles":"visible"}
```

### Inspecting #__next children again

Looking at the children of #__next again to see if there is any hidden or absolutely positioned content that I missed.

**Code executed:**
```
const data = {
    childrenOfNext: Array.from(document.getElementById('__next').children).map(c => ({
        tagName: c.tagName,
        className: c.className,
        style: c.getAttribute('style'),
        rect: c.getBoundingClientRect()
    }))
};
```

**Data returned:**
```
Error: Could not stringify the object[object Object]
```

### Getting simple children info

Attempting to get children info without circular references.

**Code executed:**
```
const nextDiv = document.getElementById('__next');
const data = {
    children: Array.from(nextDiv.children).map(c => ({
        tagName: c.tagName,
        className: c.className,
        rect: {
            width: c.offsetWidth,
            height: c.offsetHeight,
            top: c.offsetTop,
            left: c.offsetLeft
        }
    }))
};
```

**Data returned:**
```
{"children":[{"tagName":"DIV","className":"","rect":{"width":1263,"height":0,"top":0,"left":0}},{"tagName":"DIV","className":"","rect":{"width":1263,"height":1080,"top":0,"left":0}}]}
```


















