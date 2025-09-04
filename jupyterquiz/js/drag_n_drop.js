class DnDQuestion extends Question {
    constructor(qa, id, idx, opts, rootDiv) {
        super(qa, id, idx, opts, rootDiv);
    }
    render() {
        console.log("TODO " + this.qa.type)
        make_dnd(this.qa, this.outerqDiv, this.qDiv, this.aDiv, dispatchEvent.id);
        this.wrapper.appendChild(this.fbDiv);
    }
}
Question.register("drag_n_drop", DnDQuestion);

function make_dnd(qa, outerqDiv, qDiv, aDiv, id) {
    var shuffled;
    if (shuffle_answers == true) {
        //console.log(shuffle_answers+" read as true");
        shuffled = getRandomSubarray(qa.answers, qa.answers.length);
    } else {
        //console.log(shuffle_answers+" read as false");
        shuffled = qa.answers;
    }


    var num_correct = 0;

    shuffled.forEach((item, index, ans_array) => {
        //console.log(answer);

        // Make label for input element
        var lab = document.createElement("label");
        lab.className = "DnDButton";
        lab.id = id + '-' + index;
        lab.onclick = check_mc;

        // Make input element
        var inp = document.createElement("input");
        inp.type = "radio";
        inp.id = "quizo" + id + index;
        inp.name = "dndgroup-" + id; // for grouping radios
        inp.className = "sr-only"; // or "visually-hidden" or whatever you call it


        lab.append(inp); // input is now inside the label

        var aSpan = document.createElement('span');
        if ("answer" in item) {
            aSpan.innerHTML = jaxify(item.answer);
        }
        lab.append(aSpan);

        // Create div for code inside question
        if ("code" in item) {
            var codeSpan = document.createElement('span');
            codeSpan.id = "code" + id + index;
            codeSpan.className = "QuizCode";
            var codePre = document.createElement('pre');
            codeSpan.append(codePre);
            var codeCode = document.createElement('code');
            codePre.append(codeCode);
            codeCode.innerHTML = item.code;
            lab.append(codeSpan);
        }

        // Set the data attributes for the answer
        lab.setAttribute('data-correct', item.correct);
        if (item.correct) {
            num_correct++;
        }
        if ("feedback" in item) {
            lab.setAttribute('data-feedback', item.feedback);
        }
        lab.setAttribute('data-answered', 0);

        // Only append the label (input is inside)
        aDiv.append(lab);


    });

    if (num_correct > 1) {
        outerqDiv.className = "ManyChoiceQn";
    } else {
        outerqDiv.className = "MultipleChoiceQn";
    }

    return num_correct;
}