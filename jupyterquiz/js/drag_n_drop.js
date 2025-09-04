class DnDQuestion extends Question {
    constructor(qa, id, idx, opts, rootDiv) {
        super(qa, id, idx, opts, rootDiv);
    }
    render() {
        console.log("TODO " + this.qa.type
    }
}
Question.register("drag_n_drop", DnDQuestion);
