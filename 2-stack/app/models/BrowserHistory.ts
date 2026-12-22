import Stack from "./Stack";

export class BrowserHistory {

   private backStack: Stack<string>;
   private forwardStack: Stack<string>
   private currentPage: string | null;
    constructor(
        currentPage: string | null = null,
        backStack: Stack<string> = new Stack<string>(),
        forwardStack: Stack<string> = new Stack<string>()
      ) {
        this.currentPage = currentPage;
        this.backStack = backStack;
        this.forwardStack = forwardStack; 
    }

        visitPage(url: string): void {
       const cleanUrl = url.trim();
       if (!cleanUrl || cleanUrl === this.currentPage) return;
    
        // Only push to backStack if there is already a current page (avoid pushing null)
        if (this.currentPage !== null) {
          this.backStack.push(this.currentPage);
        }

        this.currentPage = cleanUrl;
        this.forwardStack.clear(); // Clear forward history on new visit
        
    };

    goBack(): string | null {
         
     if (this.backStack.isEmpty() || this.currentPage === null) {
          return this.currentPage;
        }
    
        this.forwardStack.push(this.currentPage);
        this.currentPage = this.backStack.pop()!;
        return this.currentPage;   
        
    }

    goForward(): string | null{
       if (this.forwardStack.isEmpty() || this.currentPage === null) {
         return this.currentPage;
       }
   
       this.backStack.push(this.currentPage);
       this.currentPage = this.forwardStack.pop()!;
       return this.currentPage;
    }

    getCurrentPage(): string | null {
        return this.currentPage;
    }

    canGoBack(): boolean {
        return !this.backStack.isEmpty();
    }

    canGoForward(): boolean {
        return !this.forwardStack.isEmpty();
    }

 getBackHistory(): string[] {
     return this.backStack.toArray();
   }

   getForwardHistory(): string[] {
     return this.forwardStack.toArray();
   }

};
