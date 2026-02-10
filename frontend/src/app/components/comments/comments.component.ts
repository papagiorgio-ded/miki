import { Component, Input } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-comments',
  imports: [FormsModule, CommonModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css'
})
export class CommentsComponent {
  @Input() postId!: number;
  public newCommentContent: string = '';
  commentsList: any[] = [];
  constructor(private api: RestApiService) {}

  ngOnInit() {
    this.loadComments();
  }

  loadComments() {
    this.api.getComments(this.postId).subscribe((data) => {
      console.log('Comments for post', data);
      this.commentsList = data;
    });
  }

  addComment() {
    this.api.createComment(this.postId.toString(), this.newCommentContent).subscribe(response => {
      console.log('Comment added successfully', response);
      this.loadComments(); // Refresh comments after adding a new one
    });
  }

  deleteComment(commentId: number) {
    this.api.deleteComment(commentId.toString()).subscribe(response => {
      console.log('Comment deleted successfully', response);
      this.loadComments(); // Refresh comments after deletion
    });
  }
}
