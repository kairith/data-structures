
export abstract class Activity {
  private static nextId = 1;

  public readonly id: number;
  public readonly createdAt: Date;

  constructor(public readonly message: string) {
    if (!message.trim()) {
      throw new Error("Activity message cannot be empty");
    }
    this.id = Activity.nextId++;
    this.createdAt = new Date();
  }

  abstract get type(): string;

  format(): string {
    return `[${this.type}] ${this.message}`;
  }
}

export class PostActivity extends Activity {
  get type(): string {
    return "Post";
  }
}

export class LikeActivity extends Activity {
  get type(): string {
    return "Like";
  }
}

export class CommentActivity extends Activity {
  get type(): string {
    return "Comment";
  }
}